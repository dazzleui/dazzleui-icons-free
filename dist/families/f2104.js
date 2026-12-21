import {createElement} from "react";
import {LinearChartsChartUserSquare} from "../icons/LinearChartsChartUserSquare.js";
const styles={linear:LinearChartsChartUserSquare};
function ChartUserSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartUserSquare};
