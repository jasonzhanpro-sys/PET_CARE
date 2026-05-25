"use client";

import { Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type FormState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

const getDefaultArrivalTime = () => {
  const target = new Date();
  target.setDate(target.getDate() + 1);
  target.setHours(9, 30, 0, 0);

  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, "0");
  const day = String(target.getDate()).padStart(2, "0");
  const hours = String(target.getHours()).padStart(2, "0");
  const minutes = String(target.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

export function BookingForm() {
  const [formState, setFormState] = useState<FormState>({
    status: "idle",
    message: ""
  });
  const defaultArrivalTime = useMemo(() => getDefaultArrivalTime(), []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setFormState({ status: "loading", message: "正在提交预约信息..." });

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          pet: formData.get("pet"),
          service: formData.get("service"),
          expectedArrival: formData.get("expectedArrival"),
          message: formData.get("message")
        })
      });

      const result = (await response.json()) as { ok: boolean; message: string };

      if (!response.ok || !result.ok) {
        setFormState({ status: "error", message: result.message || "提交失败，请稍后再试。" });
        return;
      }

      setFormState({ status: "success", message: result.message });
      form.reset();
    } catch {
      setFormState({ status: "error", message: "网络暂时不可用，请稍后再试。" });
    }
  };

  return (
    <form className="grid gap-4 rounded-lg bg-white p-5 shadow-soft md:p-7" onSubmit={handleSubmit}>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        主人姓名
        <input
          className="min-h-12 rounded-lg border border-leaf-100 bg-leaf-50/40 px-4 text-base font-medium outline-none transition focus:border-leaf-500 focus:bg-white"
          name="name"
          placeholder="例如：小林"
          required
          type="text"
        />
      </label>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        联系电话
        <input
          className="min-h-12 rounded-lg border border-leaf-100 bg-leaf-50/40 px-4 text-base font-medium outline-none transition focus:border-leaf-500 focus:bg-white"
          name="phone"
          placeholder="请输入手机号"
          required
          type="tel"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          宠物类型
          <select
            className="min-h-12 rounded-lg border border-leaf-100 bg-leaf-50/40 px-4 text-base font-medium outline-none transition focus:border-leaf-500 focus:bg-white"
            name="pet"
            required
          >
            <option value="">请选择</option>
            <option>小型犬</option>
            <option>中大型犬</option>
            <option>猫咪</option>
            <option>其他宠物</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          预约服务
          <select
            className="min-h-12 rounded-lg border border-leaf-100 bg-leaf-50/40 px-4 text-base font-medium outline-none transition focus:border-leaf-500 focus:bg-white"
            name="service"
            required
          >
            <option value="">请选择</option>
            <option>基础洗护</option>
            <option>精致美容</option>
            <option>舒缓 SPA</option>
            <option>同城接送</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        期望到店日期
        <input
          className="min-h-12 rounded-lg border border-leaf-100 bg-leaf-50/40 px-4 text-base font-medium outline-none transition focus:border-leaf-500 focus:bg-white"
          defaultValue={defaultArrivalTime}
          name="expectedArrival"
          required
          type="datetime-local"
        />
      </label>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        备注
        <textarea
          className="min-h-28 rounded-lg border border-leaf-100 bg-leaf-50/40 px-4 py-3 text-base font-medium outline-none transition focus:border-leaf-500 focus:bg-white"
          name="message"
          placeholder="可以写宠物名字、体重、性格或特殊护理需求"
        />
      </label>
      <p
        aria-live="polite"
        className={`min-h-6 text-sm font-semibold ${
          formState.status === "error" ? "text-clay" : "text-leaf-700"
        }`}
      >
        {formState.message}
      </p>
      <button className="btn-primary w-full" disabled={formState.status === "loading"} type="submit">
        <Send className="size-4" aria-hidden="true" />
        {formState.status === "loading" ? "提交中..." : "提交预约"}
      </button>
    </form>
  );
}
