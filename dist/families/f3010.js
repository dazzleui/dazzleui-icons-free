import {createElement} from "react";
import {LinearMoneyChartLine} from "../icons/LinearMoneyChartLine.js";
const styles={linear:LinearMoneyChartLine};
function ChartLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartLine};
