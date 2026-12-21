import {createElement} from "react";
import {LinearPeopleUserShield} from "../icons/LinearPeopleUserShield.js";
const styles={linear:LinearPeopleUserShield};
function UserShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserShield};
