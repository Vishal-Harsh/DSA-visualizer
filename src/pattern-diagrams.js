'use strict';

const PatternDiagrams = (() => {
  const safe = text => escapeHTML(String(text)).replaceAll('"','&quot;');
  const spoken = ch => ch==='*' ? 'star' : ch===' ' ? 'space' : ch;
  const location = (row,col) => `Row ${row} · Col ${col}`;
  // A token can hold a complete number, such as "10", in one position.
  const outputRow = (frame,r) => frame.tokens ? frame.tokens[r-1] || [] : Array.from(frame.grid[r-1] || '');

  // Read the printed text directly. The loop counter and the print cursor
  // differ just after print(), and again immediately after println().
  function focus(frame){
    const {phase,vars:{row,col},height,bound} = frame;
    const positions = outputRow(frame,row);
    const used = positions.length;
    const symbol = positions[used-1] ?? frame.symbol;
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
    const {width,height,phase} = frame;
    const state = focus(frame);
    const matches = (cell,r,c) => cell?.row===r && cell.col===c;
    let cells = '';
    const output = [];
    for(let r=1;r<=height;r++){
      const chars = outputRow(frame,r);
      if(chars.length)output.push(`Row ${r} prints ${chars.map(spoken).join(' ')}`);
      // Reserve one gutter column so a full-width row has room for its turn.
      for(let c=1;c<=width+1;c++){
        const ch = chars[c-1];
        const turn = matches(state.turn,r,c);
        const styles = ['patdg-cell'];
        if(ch!=null)styles.push('patdg-ink');
        if(ch==='*')styles.push('patdg-star');
        if(ch===' ')styles.push('patdg-space');
        if(ch?.length===2)styles.push('patdg-pair');
        if(ch?.length>2)styles.push('patdg-long');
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
    const {phase,vars:{row,col,n},height} = frame;
    const printed = outputRow(frame,row);
    const symbol = frame.symbol ?? printed[printed.length-1];
    const scene = {
      p6:'racetrack',p7:'sand pyramid',p8:'bunch of grapes',p9:'gem diamond',p10:'pine forest on the slope',
      p11:'light display in the science lab',p12:'matching towers across the river',
      p13:'carnival queue',p14:'set of bead necklaces',p15:'bookshop display'
    }[lab.id];
    const action = {
      p1:`placing a patio tile at row ${row}, column ${col}`,
      p2:`lighting lantern ${col} in row ${row}`,
      p3:`labelling a seat with its position, ${col}`,
      p4:`labelling a parcel with shelf number ${row}`,
      p5:`hanging icicle ${col} in row ${row}`,
      p6:`stamping lane number ${symbol} on the track`,
      p7:`placing a gold block in row ${row} of the pyramid`,
      p8:`adding a grape to row ${row} of the bunch`,
      p9:`setting a gem in row ${row} of the diamond`,
      p10:`planting pine tree ${col} in row ${row} on the slope`,
      p11:`switching light ${col} in row ${row} ${symbol==='1'?'on (1)':'off (0)'}`,
      p12:col<=row ? `placing block ${symbol} in the left tower` :
        `matching block ${symbol} in the right tower`,
      p13:`giving ticket ${symbol} to guest ${col} in row ${row}`,
      p14:`stamping ${symbol} on bead ${col} of necklace ${row}`,
      p15:`putting book ${symbol} in position ${col} on shelf ${row}`
    };
    const gap = {
      p7:'leaving a space to centre the gold blocks',
      p8:'leaving a space to centre the grapes',
      p9:'leaving a space to centre the gems',
      p12:'leaving a space for the river between the towers'
    }[lab.id] || 'leaving one empty space';
    const first = {
      p11:`starting at the first light in row ${row}`,
      p12:'returning to the outside edge of the left tower',
      p13:`finding the first guest in row ${row}`,
      p14:`starting necklace ${row} with a place for A`,
      p15:`starting shelf ${row} at the spot for book A`
    }[lab.id] || `starting row ${row} at its first position`;
    const check = {
      p11:`checking whether row ${row} has a light at position ${col}`,
      p12:`checking whether position ${col} is within the full width of both banks`,
      p13:`checking whether row ${row} has a guest in position ${col}`,
      p14:`checking whether necklace ${row} needs bead ${col}`,
      p15:`checking whether shelf ${row} has a spot at position ${col}`
    }[lab.id] || `checking whether position ${col} fits in row ${row}`;
    const moving = row>height ? 'moving past the last row' : {
      p6:'moving to a shorter stretch of track',
      p7:'moving to a wider layer of the pyramid',
      p8:'starting a row with fewer grapes',
      p9:row===n+1 ? 'repeating the widest row of gems' :
        row<=n ? 'moving to a wider row of gems' : 'moving to a narrower row of gems',
      p10:row<=n ? 'starting a row with one more pine tree' : 'starting a row with one fewer pine tree',
      p11:'moving to a row that starts with the opposite light setting',
      p12:row===n ? 'moving to the row where the two towers meet' : 'narrowing the gap by one place on each bank',
      p13:'moving to the next row of guests without restarting the ticket numbers',
      p14:'moving to a necklace with one more letter',
      p15:'moving to a shelf with room for one fewer book'
    }[lab.id] || `moving the row counter to ${row}`;
    const firstLine = method.lines?.[frame.line-1]?.code.trim().replace(/\s*\{.*$/,'');
    const steps = {
      start:[`checking the size of the ${scene || 'pattern'}`,firstLine || 'public void pattern(int n)'],
      row:['starting at the first row','row = 1'],
      checkRow:[`checking whether row ${row} belongs in the pattern`,`row <= ${lab.rows}`],
      first:[first,'col = 1'],
      checkCol:[check,`col <= ${lab.limit}`],
      print:[symbol===' '?gap:action[lab.id] || `placing a ${lab.prop} in row ${row}`,`System.out.print(${lab.symbol})`],
      nextCol:[`moving the marker to position ${col}`,'col++'],
      newline:[row===height?'ending the last line':'moving back to the left for a new line','System.out.println()'],
      nextRow:[moving,'row++'],
      end:[`finishing the ${scene || 'pattern'} and putting the tools away`,'}']
    };
    const [story,code] = steps[phase];
    return `In the story this was ${safe(story)}, in the code it is <code>${safe(code)}</code>.`;
  }

  return {draw,bridge};
})();
