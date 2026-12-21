const {createElement}=require("react");
const {LinearChartsSquareKanban}=require("../icons/LinearChartsSquareKanban.cjs");
const styles={linear:LinearChartsSquareKanban};
function SquareKanban({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareKanban=SquareKanban;
