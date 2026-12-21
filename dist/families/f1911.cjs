const {createElement}=require("react");
const {LinearAutomotiveTrainTram}=require("../icons/LinearAutomotiveTrainTram.cjs");
const styles={linear:LinearAutomotiveTrainTram};
function TrainTram({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrainTram=TrainTram;
