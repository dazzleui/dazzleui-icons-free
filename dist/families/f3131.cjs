const {createElement}=require("react");
const {LinearSecurityFileContract}=require("../icons/LinearSecurityFileContract.cjs");
const styles={linear:LinearSecurityFileContract};
function FileContract({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileContract=FileContract;
