const {createElement}=require("react");
const {LinearEnergyWifiFair}=require("../icons/LinearEnergyWifiFair.cjs");
const styles={linear:LinearEnergyWifiFair};
function WifiFair({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WifiFair=WifiFair;
