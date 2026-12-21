const {createElement}=require("react");
const {LinearMapsCircleParkingSplash}=require("../icons/LinearMapsCircleParkingSplash.cjs");
const styles={linear:LinearMapsCircleParkingSplash};
function CircleParkingSplash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleParkingSplash=CircleParkingSplash;
