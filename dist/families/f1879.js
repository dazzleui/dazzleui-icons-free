import {createElement} from "react";
import {LinearArrowsRefreshCwAlt4} from "../icons/LinearArrowsRefreshCwAlt4.js";
const styles={linear:LinearArrowsRefreshCwAlt4};
function RefreshCwAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCwAlt4};
