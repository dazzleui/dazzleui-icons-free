import {createElement} from "react";
import {LinearChartsSquareKanban} from "../icons/LinearChartsSquareKanban.js";
const styles={linear:LinearChartsSquareKanban};
function SquareKanban({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareKanban};
