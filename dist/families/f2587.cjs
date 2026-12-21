const {createElement}=require("react");
const {LinearEnergyCloudLock}=require("../icons/LinearEnergyCloudLock.cjs");
const styles={linear:LinearEnergyCloudLock};
function CloudLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudLock=CloudLock;
