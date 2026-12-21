import {createElement} from "react";
import {LinearArrowsRefreshCwAlt3} from "../icons/LinearArrowsRefreshCwAlt3.js";
const styles={linear:LinearArrowsRefreshCwAlt3};
function RefreshCwAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCwAlt3};
