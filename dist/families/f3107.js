import {createElement} from "react";
import {LinearPeopleUserShieldAlt1} from "../icons/LinearPeopleUserShieldAlt1.js";
const styles={linear:LinearPeopleUserShieldAlt1};
function UserShieldAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserShieldAlt1};
