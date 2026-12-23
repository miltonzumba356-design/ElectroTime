import Site from './site/Site'
import CompanyRegistration from './components/CompanyRegistration'
import { Component as InfiniteGrid } from './components/ui/the-infinite-grid'

const path = window.location.pathname
const isDemo = path === '/demo'
const isCompanyRegister = path === '/cadastro-empresa' || path === '/registro-empresa'

function App() {
  if (isDemo) {
    return <InfiniteGrid />
  }

  if (isCompanyRegister) {
    return <CompanyRegistration />
  }

  return <Site />
}

export default App
