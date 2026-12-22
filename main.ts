f=require('fs')
q=f.globSync('/input/*')[0]
r=(''+f.readFileSync(q)).split(`
`)
r.pop()
k=x=>x.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0))
r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b))
f.writeFileSync(q.replace(/in/g,'out'),r.join(`
`)+`
`)