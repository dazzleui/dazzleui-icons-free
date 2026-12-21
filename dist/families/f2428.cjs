const {createElement}=require("react");
const {LinearEcommerceMobileSignalOut}=require("../icons/LinearEcommerceMobileSignalOut.cjs");
const styles={linear:LinearEcommerceMobileSignalOut};
function MobileSignalOut({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileSignalOut=MobileSignalOut;
