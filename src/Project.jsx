import React, { use } from 'react';
import Data from './assets/Components/Data';

const Project = ({ allImage }) => {
    const myData = use(allImage)

    console.log(myData)



    return (
      <div className="">
        <h1 className="">allImage:{myData.length}</h1>
        <div className="divide">
          {myData.map((data) => (
            <Data data={data}></Data>
          ))}
        </div>
      </div>
    )
}

export default Project;