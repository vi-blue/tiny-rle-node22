import s from"fs"
s.globSync('/input/*').map(e=>s.writeFileSync(`/output/${e.slice(7,-2)}out`,`${s.readFileSync(e)}`.replace(/^.*\n|(.)\1*/g,(m,g)=>g?m.length+g:'')))
