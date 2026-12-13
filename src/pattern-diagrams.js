'use strict';

const PatternDiagrams = (() => {
  const safe = text => escapeHTML(String(text)).replaceAll('"','&quot;');
  const spoken = ch => ch==='*' ? 'star' : ch===' ' ? 'space' : ch;
  const location = (row,col) => `Row ${row} · Col ${col}`;

  // Read the printed text directly. The loop counter and the print cursor
  // differ just after print(), and again immediately after println().
  function focus({phase,vars:{row,col},grid,height,bound,symbol}){
    const used = Array.from(grid[row-1] || '').length;
    const last = row===height;
    const at = (r,c) => ({row:r,col:c});
    if(phase==='start')return {title:'Output',detail:'Nothing printed yet'};
    if(phase==='end' || row>height)return {
      title:phase==='end'?'Output complete':'No more rows',
      detail:`${height} row${height===1?'':'s'} printed`
    };
    if(phase==='newline')return {
      title:'New line',detail:last?'Last row finished':`Next · row ${row+1}, col 1`,
      turn:at(row,used+1),next:last?null:at(row+1,1)
    };
    const printed = phase==='print';
    // On row++, col still holds the previous line's final counter.
    const cursor = printed ? used+1 : phase==='nextRow' ? 1 : col ?? 1;
    const full = bound!=null && cursor>bound;
    const next = full ? null : at(row,cursor);
    const turn = full ? at(row,used+1) : null;
    if(printed)return {
      title:symbol===' '?'Printed a space':`Printed ${symbol}`,
      detail:location(row,used),now:at(row,used),next,turn
    };
    if(full)return {title:`Row ${row} is full`,detail:'New line next',turn};
    return {title:'Next position',detail:location(row,cursor),next};
  }

  function draw(lab,method,frame){
    const {grid,width,height,phase} = frame;
    const state = focus(frame);
    const matches = (cell,r,c) => cell?.row===r && cell.col===c;
    let cells = '';
    const output = [];
    for(let r=1;r<=height;r++){
      const chars = Array.from(grid[r-1] || '');
      if(chars.length)output.push(`Row ${r} prints ${chars.map(spoken).join(' ')}`);
      // Reserve one gutter column so a full-width row has room for its turn.
      for(let c=1;c<=width+1;c++){
        const ch = chars[c-1];
        const turn = matches(state.turn,r,c);
        const styles = ['patdg-cell'];
        if(ch!=null)styles.push('patdg-ink');
        if(ch==='*')styles.push('patdg-star');
        if(ch===' ')styles.push('patdg-space');
        if(matches(state.now,r,c))styles.push('patdg-now');
        if(matches(state.next,r,c))styles.push('patdg-next');
        if(c>width)styles.push('patdg-gutter');
        if(turn)styles.push(phase==='newline'?'patdg-turn':'patdg-pending');
        cells+=`<span class="${styles.join(' ')}">${turn?'↵':safe(ch ?? '')}</span>`;
      }
    }
    const guide = state.turn && phase!=='newline' ? '↵ New line next' :
      state.next ? `Next · column ${state.next.col}` : '';
    const label = [state.title,state.detail,phase==='print'?guide:'',...output].filter(Boolean).join('. ');
    const size = height<=3 ? 25 : height===4 ? 21 : height===5 ? 17 : 16;
    return `<div class="patdg" role="img" aria-label="${safe(label)}">
      <div class="patdg-board" style="--patdg-cols:${width+1};--patdg-size:${size}px">${cells}</div>
      <div class="patdg-info"><b>${safe(state.title)}</b>
        <span>${safe(state.detail)}</span>
        ${phase==='print' ? `<small>${safe(guide)}</small>` : ''}
      </div></div>`;
  }

  function bridge(lab,method,frame){
    const {phase,vars:{row,col},height,symbol} = frame;
    const action = {
      p1:`placing a patio tile at row ${row}, column ${col}`,
      p2:`lighting lantern ${col} in row ${row}`,
      p3:`labelling a seat with its position, ${col}`,
      p4:`labelling a parcel with shelf number ${row}`,
      p5:`hanging icicle ${col} in row ${row}`
    };
    const firstLine = method.lines?.[frame.line-1]?.code.trim().replace(/\s*\{.*$/,'');
    const steps = {
      start:['checking the size of the pattern',firstLine || 'public void pattern(int n)'],
      row:['starting at the first row','row = 1'],
      checkRow:[`checking whether row ${row} belongs in the pattern`,`row <= ${lab.rows}`],
      first:[`starting row ${row} at its first position`,'col = 1'],
      checkCol:[`checking whether position ${col} fits in row ${row}`,`col <= ${lab.limit}`],
      print:[symbol===' '?'leaving one empty space':action[lab.id] || `placing a ${lab.prop} in row ${row}`,`System.out.print(${lab.symbol})`],
      nextCol:[`moving the marker to position ${col}`,'col++'],
      newline:[row===height?'ending the last line':'moving back to the left for a new line','System.out.println()'],
      nextRow:[`moving the row counter to ${row}`,'row++'],
      end:['finishing the pattern and putting the tools away','}']
    };
    const [story,code] = steps[phase];
    return `In the story this was ${safe(story)}, in the code it is <code>${safe(code)}</code>.`;
  }

  return {draw,bridge};
})();
