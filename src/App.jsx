import { useState } from 'react'
import './App.css'
import { CheckBox } from './components/forms/checkbox'
import { Input } from './components/forms/input'
import { ProductCategoryRow } from './components/products/productCategoryRow'
import { ProductRow } from './components/products/productRow'
import { Products_Mock } from './Products_Mock'


function App() {
  const [showStockedOnly, setShowStockedOnly] = useState(false)
  const [search, setSearch] = useState('')
  const [range, setRange] = useState(0)

  const productsVisible = Products_Mock.filter(p => {
    if (showStockedOnly && !p.stocked) 
      return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (range && parseInt(p.price.split('$')[1]) < range){
      return false;
    }
    return true 
  })

  return (
    <div className='container'>
      <SearchBar 
        showStockedOnly={showStockedOnly} 
        onStockedOnlyChange={setShowStockedOnly} 
        search={search} 
        onSearchChange={setSearch} 
        range={range} 
        onRangeChange={setRange}
      />

      <ProductsTable 
        products={productsVisible} 
        showStockedOnly={showStockedOnly} 
        search={search} 
      />
    </div>
  )
}

function SearchBar({showStockedOnly, onStockedOnlyChange, search, onSearchChange, range, onRangeChange}) {  
  return <>
    <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'start', gap: '15px', marginBottom: '20px'}}>
      <Input 
        placeholder="Rechercher" 
        value={search} 
        onChange={onSearchChange} 
      />
      <input type='range' className='form-range' min='0' max='100' value={range} onChange={(e) => onRangeChange(e.target.value)} /> <span className='badge bg-secondary'>{range}</span>
      <CheckBox 
        id="stocked" 
        label="Afficher les produits en stock" 
        checked={showStockedOnly} 
        onChange={onStockedOnlyChange} 
      />
    </div>
  </>
}


function ProductsTable ({products}) {
  const rows = []

  let lastCategory = null

  products.forEach((product) => {
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow key={product.category} name={product.category} />
      )
    }
    lastCategory = product.category

    rows.push(
      <ProductRow key={product.name} product={product} />
    )
  })

  return <>
    <table className='table'>
      <thead>
        <tr>
          <th>Nom</th>
          <th>Prix</th>
        </tr>
      </thead>
      <tbody>
        {rows}
      </tbody>
    </table>
  </>
}

export default App
