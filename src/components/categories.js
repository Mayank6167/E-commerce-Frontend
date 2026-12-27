import { dummydata } from './dummydata'

const collections = [
  ['Electronics', 'pearl-earbuds'],
  ['Fashion', 'suede-sneakers'],
  ['Beauty', 'amber-perfume'],
  ['Home & Kitchen', 'green-kettle'],
  ['Sports', 'dumbbells'],
]

export default collections.map(([name, id]) => ({
  name,
  image: dummydata.find(product => product.id === id).image,
  count: dummydata.filter(product => product.category === name).length,
}))
