import {createElement} from "react";
import {LinearArrowsRefreshCcwAlt4} from "../icons/LinearArrowsRefreshCcwAlt4.js";
const styles={linear:LinearArrowsRefreshCcwAlt4};
function RefreshCcwAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCcwAlt4};
