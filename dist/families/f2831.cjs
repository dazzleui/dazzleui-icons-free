const {createElement}=require("react");
const {LinearHalloweenJackOLantern}=require("../icons/LinearHalloweenJackOLantern.cjs");
const styles={linear:LinearHalloweenJackOLantern};
function JackOLantern({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.JackOLantern=JackOLantern;
