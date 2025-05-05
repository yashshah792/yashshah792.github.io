import React from 'react';
import IconLink from "./IconLink";
import {Box} from "@mui/material";

function PortfolioBlock(props) {
   const {image, live, source, title} = props;
   return (
      <div className="w-full h-64 flex items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold text-gray-500">TBD</h1>
    </div>
   );
}

export default PortfolioBlock;