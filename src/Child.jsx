// import React from "react";


const Child = ({ data, key }) => {
  console.log(data);
  return (
    <>
      {
        data?.idDir ? data.child.map((subChild, i) =>
          <>
            <p>ssdd</p>
            <Child data={subChild} key={i} />
          </>)
          :
          <ul key={key}>
            <li>{data?.id}</li>
            <li>{data?.name}</li>
            <li>{data?.idDir}</li>
            <li>{data?.path}</li>
          </ul>
      }

      {/* <ul key={key}>
        <li>{data?.id}</li>
        <li>{data?.name}</li>
        <li>{data?.idDir}</li>
        <li>{data?.path}</li>
      </ul> */}
    </>
  )
}

export default Child;