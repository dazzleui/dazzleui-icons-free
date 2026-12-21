const {createElement}=require("react");
const {LinearSecurityFileLockAlt}=require("../icons/LinearSecurityFileLockAlt.cjs");
const styles={linear:LinearSecurityFileLockAlt};
function FileLockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileLockAlt=FileLockAlt;
