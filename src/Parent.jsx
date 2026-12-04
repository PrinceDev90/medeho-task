// import React from "react";

import { useState } from "react";
import Child from "./Child";


const Parent = () => {

  let currentFileView = [
    {
      "id": 1,
      "name": "abcd",
      "path": "/abcd",
      "isDir": true,
      "child": [
        {
          "id": 101,
          "name": "jan.js",
          "isDir": false,
          "path": "/abcd/jan.js"
        },
        {
          "id": 102,
          "name": "newfolder",
          "isDir": true,
          "child": [],
          "path": "/abcd/newfolder"
        },
        {
          "id": 103,
          "name": "todo.md",
          "isDir": false,
          "path": "/abcd/todo.md"
        }
      ]
    },
    {
      "id": 2,
      "name": "klioo.py",
      "isDir": false,
      "path": "/klioo.py"
    },
    {
      "id": 3,
      "name": "qeqw.js",
      "isDir": false,
      "path": "/qeqw.js"
    },
    {
      "id": 4,
      "name": "jammm",
      "isDir": true,
      "path": "/jammm",
      "child": [
        {
          "id": 401,
          "name": "jan.js",
          "isDir": false,
          "path": "/jammm/jan.js"
        },
        {
          "id": 402,
          "name": "newfolder",
          "isDir": true,
          "path": "/jammm/newfolder",
          "child": [
            {
              "id": 40201,
              "name": "jan.js",
              "isDir": false,
              "path": "/jammm/newfolder/jan.js"
            },
            {
              "id": 40202,
              "name": "newfolder",
              "isDir": true,
              "child": [],
              "path": "/jammm/newfolder/newfolder"
            },
            {
              "id": 40203,
              "name": "todo.md",
              "isDir": false,
              "path": "/jammm/newfolder/todo.md"
            }
          ]
        },
        {
          "id": 403,
          "name": "todo.md",
          "isDir": false,
          "path": "/jammm/todo.md"
        }
      ]
    }
  ]





  const [fileStructure, setFileStructure] = useState(currentFileView);
  return (
    <>
      {
        fileStructure.map((rootFile, i) => (
          <Child key={i} data={rootFile} />
        )
        )
      }
    </>
  )
}

export default Parent;