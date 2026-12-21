const {createElement}=require("react");
const {LinearSecurityUserLockAlt}=require("../icons/LinearSecurityUserLockAlt.cjs");
const styles={linear:LinearSecurityUserLockAlt};
function UserLockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserLockAlt=UserLockAlt;
