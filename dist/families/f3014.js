import {createElement} from "react";
import {LinearMoneyChartPie} from "../icons/LinearMoneyChartPie.js";
const styles={linear:LinearMoneyChartPie};
function ChartPie({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartPie};
