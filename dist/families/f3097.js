import {createElement} from "react";
import {LinearPeopleUserPlus} from "../icons/LinearPeopleUserPlus.js";
const styles={linear:LinearPeopleUserPlus};
function UserPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserPlus};
