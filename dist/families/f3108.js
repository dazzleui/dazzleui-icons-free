import {createElement} from "react";
import {LinearPeopleUserShieldAlt} from "../icons/LinearPeopleUserShieldAlt.js";
const styles={linear:LinearPeopleUserShieldAlt};
function UserShieldAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserShieldAlt};
