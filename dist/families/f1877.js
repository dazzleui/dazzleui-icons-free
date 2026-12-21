import {createElement} from "react";
import {LinearArrowsRefreshCwAlt2} from "../icons/LinearArrowsRefreshCwAlt2.js";
const styles={linear:LinearArrowsRefreshCwAlt2};
function RefreshCwAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCwAlt2};
