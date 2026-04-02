import { FC } from 'react'
import PdrForm from '../components/PdrForm'
import PdrList from '../components/PdrList'
import { usePdrs } from '../hooks/usePdrs'

const Pdr: FC = () => {
  const { pdrs, loading, error, create, update, remove } = usePdrs()

  return (
    <div className="pdr-page">
      {error && <div className="error">{error}</div>}
      <PdrForm onCreate={create} />
      <PdrList
        pdrs={pdrs}
        loading={loading}
        onUpdate={update}
        onDelete={remove}
      />
    </div>
  )
}

export default Pdr
