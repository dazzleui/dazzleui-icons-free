import {createElement} from "react";
import {LinearFilesFileChartColumn} from "../icons/LinearFilesFileChartColumn.js";
const styles={linear:LinearFilesFileChartColumn};
function FileChartColumn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileChartColumn};
