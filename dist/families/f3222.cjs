const {createElement}=require("react");
const {LinearSpinnersCircleNotch}=require("../icons/LinearSpinnersCircleNotch.cjs");
const styles={linear:LinearSpinnersCircleNotch};
function CircleNotch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleNotch=CircleNotch;
