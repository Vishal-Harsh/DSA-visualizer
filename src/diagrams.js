const Diagrams = (() => {
  const safe = value => escapeHTML(String(value));
  const many = (count, item) => Array.from({length:count}, (_, i) => item(i)).join('');
  const plural = (count, noun) => `${count} ${noun}${count === 1 ? '' : 's'}`;
  const hot = active => active ? ' lab-hot' : '';
  const map = (label, content) =>
    `<div class="lab-map" role="img" aria-label="${safe(label)}">${content}</div>`;
  const tile = (title, value, active, picture = '') =>
    `<div class="lab-tile${hot(active)}"><span>${safe(title)}</span><strong>${safe(value ?? '—')}</strong>${picture}</div>`;
  const sign = (text, active = false) =>
    `<span class="lab-sign${hot(active)}">${safe(text)}</span>`;

  function compare({vars:{a,b,best}, line}){
    const apples = n => `<div class="lab-apples">${many(n, () => '<i></i>')}</div>`;
    const verdict = line < 4 ? '?' : b > a ? '<' : b === a ? '=' : '>';
    const chosen = line === 3 || (line === 7 && b <= a) ? 'A' : line >= 5 ? 'B' : '';
    return map(`Basket A holds ${a}. Basket B holds ${b}. ${best === null ? 'Compare the counts.' : `The saved count is ${best}.`}`,
      tile('a', a, line <= 2 || line === 4 || chosen === 'A', apples(a))
      + sign(verdict, line === 4)
      + tile('b', b, line <= 2 || line === 4 || chosen === 'B', apples(b))
      + sign('→')
      + tile('best', best, line === 3 || line >= 5, apples(best ?? 0)));
  }

  function bill({vars:{cups,unit,cost,total}, line}){
    const label = `${plural(cups,'cup')}. ${unit === null ? '' : `${unit} coins each.`} `
      + `${cost === null ? '' : `Juice costs ${cost} coins.`} ${total === null ? '' : `With one tray, ${total} coins.`}`;
    return map(label, tile('cups', cups, line === 2)
      + sign('×', line === 4)
      + tile('unit', unit, line === 3)
      + sign('=', line === 4)
      + tile('cost', cost, line === 4)
      + sign('+1 →', line === 5)
      + tile('total', total, line >= 5));
  }

  // Give each passenger one position. The hulls group seats, including empty
  // seats on a partial crossing. A boarded group stays gold until trips++.
  function ferry({vars:{people,seats,left,trips}, line}, divide){
    const counted = Math.min(people, (trips ?? 0) * seats);
    const aboard = !divide && line === 6 ? people - left - counted : 0;
    const waiting = people - counted - aboard;
    const groups = Math.ceil(people / seats);
    const label = line === 2 ? `${people} waiting · ${plural(seats,'seat')} each`
      : divide && line === 3 ? plural(trips, 'full boat')
      : divide && line === 4 ? `${waiting} left over`
      : aboard ? `${aboard} aboard · ${waiting} waiting`
      : `${counted} across · ${waiting} waiting`;
    const boats = many(groups, g => {
      const first = g * seats;
      const shade = first < counted ? 'lab-across' : first < counted + aboard ? 'lab-aboard' : 'lab-dock';
      const checking = line === (divide ? 4 : 5) && first >= counted;
      const width = seats * 14;
      const x = g * (width + 4);
      return `<g class="${shade}${hot(checking)}" transform="translate(${x} 0)">
        ${many(seats, i => {
          const cx = 7 + 14 * i;
          return first + i >= people ?
            `<circle cx="${cx}" cy="14" r="4" fill="none" stroke="currentColor" stroke-dasharray="2 2"/>` :
            `<circle cx="${cx}" cy="6" r="4"/><path d="M${cx-5} 19v-3a5 5 0 0 1 10 0v3Z"/>`;
        })}
        <path d="M1 22H${width-1}l-3 5H4Z" fill="${shade === 'lab-dock' ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      </g>`;
    });
    const picture = groups ?
      `<svg viewBox="0 0 ${groups * (14 * seats + 4) - 4} 30">${boats}</svg>` :
      '<span class="lab-empty">Empty dock</span>';
    return map(`${label}. ${trips === null ? 'Trips not counted yet.' : plural(trips,'trip') + ' counted.'}`,
      `<div class="lab-boats">${picture}<span class="${hot([2,3,5,6].includes(line) || (divide && line === 4))}">${safe(label)}</span></div>`
      + tile('trips',trips,divide ? [3,5,7].includes(line) : [4,7,9].includes(line)));
  }

  function branch({vars:{h}, line}){
    const pass = h >= 120;
    const checked = line !== 2;
    const exit = yes => {
      const cy = yes ? 19 : 63;
      const path = checked && pass === yes;
      return `<g class="lab-exit${hot(path)}">
        <path d="M${yes ? '156 22' : '156 60'}H180V${cy}H225m-5 -4 5 4 -5 4" />
        <text x="199" y="${cy-5}">${yes ? 'Yes' : 'No'}</text>
        <g class="lab-node${hot(path && line !== 3)}">
          <rect x="228" y="${cy-14}" width="63" height="28" rx="14"/>
          <text x="259" y="${cy+5}">${yes}</text>
        </g>
      </g>`;
    };
    return map(`Input height ${h} cm. Is h at least 120? ${checked ? `Follow the ${pass ? 'Yes' : 'No'} arrow to ${pass}.` : 'Choose an exit.'}`,
      `<svg class="lab-flow" viewBox="0 0 294 82">
        <g class="lab-node${hot(!checked)}">
          <path d="M10 25H72L64 57H2Z"/>
          <text x="37" y="46">h = ${h}</text>
        </g>
        <path class="lab-feed" d="M71 41H88m-5 -4 5 4 -5 4"/>
        <g class="lab-node${hot(line === 3)}">
          <path d="M90 41L134 4L178 41L134 78Z"/>
          <text x="134" y="46">h ≥ 120</text>
        </g>
        ${exit(true)}${exit(false)}
      </svg>`);
  }
  function stairs({vars:{n,row,sum},line,result}, pair){
    const finished = pair ? line === 3 : line === 9;
    const lit = pair ? n : row == null ? 0 : row - (line === 6 ? 0 : 1);
    const width = n + Number(pair);
    const stars = many(n, i => {
      const r = i + 1;
      const current = r === row && !finished;
      const star = (j, copy) => {
        const shade = copy ? 'lab-copy' : r <= lit ? 'lab-lit' : current ? 'lab-next' : 'lab-off';
        return `<path class="${shade}" transform="translate(${14*j} 0)" d="M7 1l1.9 3.9 4.3.6-3.1 3 .7 4.3L7 10.7l-3.8 2.1.7-4.3-3.1-3 4.3-.6Z"/>`;
      };
      return `<g transform="translate(0 ${14*i})" class="${hot(current)}">
        ${current ? '<path class="lab-row" d="M0 2l6 5-6 5Z"/>' : ''}
        <g transform="translate(8 0)">
          ${many(r, j => star(j,false))}
          ${pair ? many(width-r, j => star(j+r,true)) : ''}
        </g>
      </g>`;
    });
    const picture = n ?
      `<svg class="lab-stairs${pair && finished ? ' lab-half' : ''}" viewBox="0 0 ${width*14+8} ${n*14}">${stars}</svg>` :
      '<span class="lab-empty">No rows</span>';
    if(pair){
      const expression = `${n} × ${n+1}${finished ? ' ÷ 2' : ''}`;
      const label = finished ? 'One staircase' : 'Paired rows';
      return map(`${n} rows of ${n+1} positions. ${finished ? `One staircase has ${result} stars.` : 'Two staircases fill a rectangle.'}`,
        picture + tile(label,expression,!finished) + sign('→') + tile('stars',result,finished));
    }
    const test = line === 5 ? `${row} ≤ ${n}?` : `n = ${n}`;
    return map(`${n} rows. ${lit} lit. ${row == null ? '' : `Row ${row}.`} ${sum == null ? '' : plural(sum,'star') + ' counted.'}`,
      picture + sign(test,line === 5 || line === 2) + tile('row',row,[3,5,7].includes(line))
      + tile('sum',sum,[4,6,9].includes(line)));
  }

  function draw(lab,method,frame){
    switch(lab.id){
      case 'myth': return compare(frame);
      case 'computer': return bill(frame);
      case 'thinking': return ferry(frame,method.id === 'divide');
      case 'flow': return branch(frame);
      case 'solve': return stairs(frame,method.id === 'pair');
      default: return '';
    }
  }

  // Frame line numbers match the displayed Java, including setup steps
  // that share a phase. Replaying a frame needs no previous animation state.
  function bridge(lab,method,frame){
    const {line,vars:v} = frame;
    const describe = {
      compare: () => ({
        2: ['Kit counting the two baskets','solve(a, b)'],
        3: ['remembering the count in A','best = a'],
        4: [v.b === v.a ? 'checking if a tie beats A' : 'asking if basket B holds more','b > best'],
        5: ['switching the choice to basket B','best = b'],
        7: [`reporting ${plural(v.best,'apple')} from ${v.b > v.a ? 'B' : 'A'}`,'return best']
      }),
      bill: () => ({
        2: [`ordering ${plural(v.cups,'cup')} of juice`,'solve(cups)'],
        3: ['reading the price for one cup','unit = 2'],
        4: ['pricing all the cups together','cost = cups * unit'],
        5: ['adding one coin for the shared tray','total = cost + 1'],
        6: [`handing Kit a bill for ${v.total} coins`,'return total']
      }),
      cross: () => ({
        2: ['checking the crowd and the ferry size','solve(people, seats)'],
        3: ['counting everyone on the dock','left = people'],
        4: ['starting a fresh trip tally','trips = 0'],
        5: [`checking the dock with ${plural(v.left,'rider')} waiting`,'left > 0'],
        6: [`boarding ${plural(v.people - v.trips * v.seats - v.left,'rider')}`,'left = Math.max(0, left - seats)'],
        7: [`ticking off crossing ${v.trips}`,'trips++'],
        9: [`reporting ${plural(v.trips,'loaded trip')}`,'return trips']
      }),
      divide: () => ({
        2: ['planning how to group the crowd','solve(people, seats)'],
        3: ['counting only full boats','trips = people / seats'],
        4: ['checking for riders outside the full groups','people % seats != 0'],
        5: ['counting one last partly filled boat','trips++'],
        7: [`announcing ${plural(v.trips,'trip')} in all`,'return trips']
      }),
      branch: () => ({
        2: [`measuring Kit at ${v.h} cm`,'solve(h)'],
        3: ['checking if Kit reaches the 120 cm line','h >= 120'],
        4: ['opening the ride gate','return true'],
        6: ['keeping the gate closed','return false']
      }),
      count: () => ({
        2: [`planning lights for ${plural(v.n,'row')}`,'solve(n)'],
        3: ['putting the marker at row 1','row = 1'],
        4: ['starting with no stars lit','sum = 0'],
        5: [`checking whether row ${v.row} exists`,'row <= n'],
        6: [`lighting ${plural(v.row,'star')} on row ${v.row}`,'sum += row'],
        7: [`moving the marker to number ${v.row}`,'row++'],
        9: [`reporting ${plural(v.sum,'lit star')}`,'return sum']
      }),
      pair: () => ({
        2: ['planning a matching set of stairs','solve(n)'],
        3: ['taking half the stars in the rectangle','return n * (n + 1) / 2']
      })
    };
    const [story,code] = describe[method.id]()[line];
    return `In the story this was ${safe(story)}, in the code it is <code>${safe(code)}</code>.`;
  }
  return {draw,bridge};
})();
