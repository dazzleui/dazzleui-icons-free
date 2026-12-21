import {createElement} from "react";
import {LinearPeopleUserSearchAlt} from "../icons/LinearPeopleUserSearchAlt.js";
const styles={linear:LinearPeopleUserSearchAlt};
function UserSearchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserSearchAlt};
