import {createElement} from "react";
import {LinearPeopleUserRefreshAlt} from "../icons/LinearPeopleUserRefreshAlt.js";
const styles={linear:LinearPeopleUserRefreshAlt};
function UserRefreshAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserRefreshAlt};
