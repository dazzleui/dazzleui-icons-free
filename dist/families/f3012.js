import {createElement} from "react";
import {LinearMoneyChartMixed} from "../icons/LinearMoneyChartMixed.js";
const styles={linear:LinearMoneyChartMixed};
function ChartMixed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartMixed};
