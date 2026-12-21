const {createElement}=require("react");
const {LinearSpinnersLoader}=require("../icons/LinearSpinnersLoader.cjs");
const styles={linear:LinearSpinnersLoader};
function Loader({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Loader=Loader;
