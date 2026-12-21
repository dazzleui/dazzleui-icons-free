const {createElement}=require("react");
const {LinearBusinessPodium}=require("../icons/LinearBusinessPodium.cjs");
const styles={linear:LinearBusinessPodium};
function Podium({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Podium=Podium;
