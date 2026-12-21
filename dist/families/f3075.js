import {createElement} from "react";
import {LinearPeoplePortraitUser} from "../icons/LinearPeoplePortraitUser.js";
const styles={linear:LinearPeoplePortraitUser};
function PortraitUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PortraitUser};
