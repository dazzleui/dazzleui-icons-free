const {createElement}=require("react");
const {LinearAutomotiveTrainSubway}=require("../icons/LinearAutomotiveTrainSubway.cjs");
const styles={linear:LinearAutomotiveTrainSubway};
function TrainSubway({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrainSubway=TrainSubway;
