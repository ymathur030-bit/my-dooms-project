
import {React} from "react"

function Child({name}) {

  console.log("Child response")
  return <h2>Helloo {name}</h2>
}

export default React.memo(Child)