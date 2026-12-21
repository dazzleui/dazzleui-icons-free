const {createElement}=require("react");
const {LinearSecurityLockAlt}=require("../icons/LinearSecurityLockAlt.cjs");
const styles={linear:LinearSecurityLockAlt};
function LockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LockAlt=LockAlt;
