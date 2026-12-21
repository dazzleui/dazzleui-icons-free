const {createElement}=require("react");
const {LinearSecurityFileLockAlt1}=require("../icons/LinearSecurityFileLockAlt1.cjs");
const styles={linear:LinearSecurityFileLockAlt1};
function FileLockAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileLockAlt1=FileLockAlt1;
