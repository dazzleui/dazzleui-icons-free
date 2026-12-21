const {createElement}=require("react");
const {LinearEnergyCloudArrowDownAlt}=require("../icons/LinearEnergyCloudArrowDownAlt.cjs");
const styles={linear:LinearEnergyCloudArrowDownAlt};
function CloudArrowDownAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudArrowDownAlt=CloudArrowDownAlt;
