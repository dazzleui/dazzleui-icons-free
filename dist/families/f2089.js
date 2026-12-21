import {createElement} from "react";
import {LinearChartsChartBullet} from "../icons/LinearChartsChartBullet.js";
const styles={linear:LinearChartsChartBullet};
function ChartBullet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartBullet};
