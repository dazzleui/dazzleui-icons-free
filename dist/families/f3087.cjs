const {createElement}=require("react");
const {LinearPeopleUserHeartAlt}=require("../icons/LinearPeopleUserHeartAlt.cjs");
const styles={linear:LinearPeopleUserHeartAlt};
function UserHeartAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserHeartAlt=UserHeartAlt;
