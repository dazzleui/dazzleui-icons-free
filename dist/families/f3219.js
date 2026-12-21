import {createElement} from "react";
import {LinearSpinnersBadge} from "../icons/LinearSpinnersBadge.js";
const styles={linear:LinearSpinnersBadge};
function Badge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Badge};
