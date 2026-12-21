const {createElement}=require("react");
const {LinearHalloweenSipderWeb}=require("../icons/LinearHalloweenSipderWeb.cjs");
const styles={linear:LinearHalloweenSipderWeb};
function SipderWeb({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SipderWeb=SipderWeb;
