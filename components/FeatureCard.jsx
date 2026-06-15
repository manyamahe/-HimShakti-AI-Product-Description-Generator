export default function FeatureCard({ title, description }) {
  return (
    <div className="border rounded-xl p-6 shadow hover:shadow-lg">

      <h3 className="text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-gray-600">
        {description}
      </p>

    </div>
  );
}