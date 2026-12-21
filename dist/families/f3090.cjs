const {createElement}=require("react");
const {LinearPeopleUserMinusAlt}=require("../icons/LinearPeopleUserMinusAlt.cjs");
const styles={linear:LinearPeopleUserMinusAlt};
function UserMinusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserMinusAlt=UserMinusAlt;
