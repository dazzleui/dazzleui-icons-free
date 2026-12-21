const {createElement}=require("react");
const {LinearEnergyCloudQuestion}=require("../icons/LinearEnergyCloudQuestion.cjs");
const styles={linear:LinearEnergyCloudQuestion};
function CloudQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudQuestion=CloudQuestion;
