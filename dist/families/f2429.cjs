const {createElement}=require("react");
const {LinearEcommerceMobileSignal}=require("../icons/LinearEcommerceMobileSignal.cjs");
const styles={linear:LinearEcommerceMobileSignal};
function MobileSignal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileSignal=MobileSignal;
