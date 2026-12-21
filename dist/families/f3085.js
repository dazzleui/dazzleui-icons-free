import {createElement} from "react";
import {LinearPeopleUserCheck} from "../icons/LinearPeopleUserCheck.js";
const styles={linear:LinearPeopleUserCheck};
function UserCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserCheck};
