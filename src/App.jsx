import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { useState } from 'react'
import Header from './componantes/Header'
import Home from './page/HomePage'
import CountryDetails from './page/CountryDeatails'
import CountryRegion from './page/CountryRegion'
import SelectedRegion from './page/SelectRegion'
import './App.css'

function App() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [sort, setSort] = useState("name-asc")

  return (
    <BrowserRouter>
      <Header
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />
      <Routes>
        <Route path="/" element={<Home search={search} filter={filter} sort={sort} />} />
        <Route path="/country/:countryName" element={<CountryDetails />} />
        <Route path="/country-region" element={<CountryRegion />} />
        <Route path="/region/:regionName" element={<SelectedRegion search={search} filter={filter} sort={sort} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
