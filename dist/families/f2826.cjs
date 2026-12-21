const {createElement}=require("react");
const {LinearHalloweenHalloweenMail}=require("../icons/LinearHalloweenHalloweenMail.cjs");
const styles={linear:LinearHalloweenHalloweenMail};
function HalloweenMail({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HalloweenMail=HalloweenMail;
