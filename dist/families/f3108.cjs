const {createElement}=require("react");
const {LinearPeopleUserShieldAlt}=require("../icons/LinearPeopleUserShieldAlt.cjs");
const styles={linear:LinearPeopleUserShieldAlt};
function UserShieldAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserShieldAlt=UserShieldAlt;
