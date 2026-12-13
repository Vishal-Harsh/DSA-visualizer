import com.sun.source.tree.*;
import com.sun.source.util.*;
import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.*;
import javax.tools.*;

// Read the same source used by the visualizer with javac's public tree API.
// A typed tree distinguishes e.g. a queue peek from a stack peek, integer
// division from floating point, and character math from concatenation.
public class PythonTrees {
    static class Source extends SimpleJavaFileObject {
        final String text;
        Source(String name, String text) {
            super(URI.create("string:///" + name + ".java"), Kind.SOURCE);
            this.text = text.replace("class Solution {", "class " + name + " {");
        }
        public CharSequence getCharContent(boolean ignored) { return text; }
    }
    static String quote(String s) {
        return "\"" + s.replace("\\","\\\\").replace("\"","\\\"").replace("\n","\\n")
            .replace("\r","\\r").replace("\t","\\t").replace("\0","\\u0000") + "\"";
    }
    final CompilationUnitTree unit;
    final SourcePositions pos;
    final Map<Tree, String> types = new IdentityHashMap<>();
    PythonTrees(CompilationUnitTree unit, Trees trees) {
        this.unit = unit;
        this.pos = trees.getSourcePositions();
        new TreePathScanner<Void, Void>() {
            public Void scan(Tree t, Void p) {
                if (t instanceof ExpressionTree || t instanceof VariableTree) {
                    var mirror = trees.getTypeMirror(new TreePath(getCurrentPath(), t));
                    if (mirror != null) types.put(t, mirror.toString().replace("java.lang.","")
                        .replace("java.util.","").replaceAll("Q[0-9]+\\.",""));
                }
                return super.scan(t,p);
            }
        }.scan(unit,null);
    }
    String data(Object o) {
        if (o == null) return "null";
        if (o instanceof Tree t) return tree(t);
        if (o instanceof List<?> list) {
            StringJoiner parts = new StringJoiner(",", "[", "]");
            for (Object v : list) parts.add(data(v));
            return parts.toString();
        }
        return quote(o.toString());
    }
    String tree(Tree t) {
        long a = pos.getStartPosition(unit,t), b = pos.getEndPosition(unit,t);
        String kind = t.getKind().name();
        long line = unit.getLineMap().getLineNumber(a);
        long end = b < 0 ? line : unit.getLineMap().getLineNumber(b - 1);
        Object[] attrs = switch (t) {
            case ClassTree c -> new Object[]{"name",c.getSimpleName(),"fields",c.getMembers().stream().filter(m -> m instanceof VariableTree).toList()};
            case MethodTree m -> new Object[]{"name",m.getName(),"params",m.getParameters(),"body",m.getBody()};
            case BlockTree bl -> new Object[]{"body",bl.getStatements()};
            case VariableTree v -> new Object[]{"name",v.getName(),"value",v.getInitializer()};
            case IfTree i -> new Object[]{"test",i.getCondition(),"yes",i.getThenStatement(),"no",i.getElseStatement()};
            case WhileLoopTree w -> new Object[]{"test",w.getCondition(),"body",w.getStatement()};
            case ForLoopTree f -> new Object[]{"init",f.getInitializer(),"test",f.getCondition(),"update",f.getUpdate(),"body",f.getStatement()};
            case ReturnTree r -> new Object[]{"value",r.getExpression()};
            case BreakTree k -> new Object[]{};
            case ContinueTree c -> new Object[]{};
            case ExpressionStatementTree e -> new Object[]{"value",e.getExpression()};
            case IdentifierTree i -> new Object[]{"name",i.getName()};
            case LiteralTree l -> new Object[]{"value",l.getValue()};
            case BinaryTree op -> new Object[]{"left",op.getLeftOperand(),"right",op.getRightOperand()};
            case UnaryTree op -> new Object[]{"value",op.getExpression()};
            case ParenthesizedTree p -> new Object[]{"value",p.getExpression()};
            case TypeCastTree c -> new Object[]{"value",c.getExpression()};
            case ConditionalExpressionTree e -> new Object[]{"test",e.getCondition(),"yes",e.getTrueExpression(),"no",e.getFalseExpression()};
            case ArrayAccessTree x -> new Object[]{"obj",x.getExpression(),"index",x.getIndex()};
            case AssignmentTree x -> new Object[]{"left",x.getVariable(),"right",x.getExpression()};
            case CompoundAssignmentTree x -> new Object[]{"left",x.getVariable(),"right",x.getExpression()};
            case MemberSelectTree m -> new Object[]{"obj",m.getExpression(),"name",m.getIdentifier()};
            case MethodInvocationTree call -> new Object[]{"fn",call.getMethodSelect(),"args",call.getArguments()};
            case NewClassTree call -> new Object[]{"args",call.getArguments()};
            case NewArrayTree ar -> new Object[]{"dims",ar.getDimensions(),"values",ar.getInitializers()};
            default -> throw new IllegalArgumentException(kind + " " + t);
        };
        StringBuilder s = new StringBuilder("{\"k\":\"").append(kind).append("\",\"line\":").append(line)
            .append(",\"end\":").append(end).append(",\"t\":").append(quote(types.getOrDefault(t,"")));
        for (int i = 0; i < attrs.length; i += 2)
            s.append(",\"").append(attrs[i]).append("\":").append(data(attrs[i+1]));
        return s.append("}").toString();
    }
    public static void main(String[] args) throws Exception {
        String[] codes = new String(System.in.readAllBytes(),StandardCharsets.UTF_8).split("\0");
        var files = new ArrayList<Source>();
        for(int i = 0; i < codes.length; i++) files.add(new Source("Q"+i,codes[i]));
        var compiler = ToolProvider.getSystemJavaCompiler();
        var job = (JavacTask)compiler.getTask(null,null,null,List.of("-proc:none","-Xlint:none"),null,files);
        var units = job.parse();
        job.analyze();
        Trees trees = Trees.instance(job);
        var out = new PrintWriter(new OutputStreamWriter(System.out,StandardCharsets.UTF_8));
        for (var unit : units) {
            var main = (ClassTree)unit.getTypeDecls().get(0);
            var methods = main.getMembers().stream().filter(m -> m instanceof ClassTree ||
                (m instanceof MethodTree fn && fn.getReturnType()!=null)).toList();
            out.println(new PythonTrees(unit,trees).data(methods));
        }
        out.flush();
    }
}
